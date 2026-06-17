---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-1998
focusopia_cluster_tags:
  - focusopia/cluster/ct-vam-vision-action-model-1998
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/ct-vam-vision-action-model-1998
---

# CT-VAM Vision-Action Model

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-13cbe4d314d7",
  "source_nickname": "CT-VAM Vision-Action Model",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T05:52:40.703Z",
  "batch_id": "manual-2026-06-10-e265f58c8ff4",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: CT-VAM: A Cerebello-Thalamic-Inspired Vision-Action Model for Efficient Visuomotor Control.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "CT-VAM: A Cerebello-Thalamic-Inspired Vision-Action Model for Efficient Visuomotor Control",
  "url": "https://arxiv.org/abs/2606.09572",
  "canonical_url": "https://arxiv.org/abs/2606.09572",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Jiacheng Li, Yize Guo, Jiabin Guo, Qingchen Liu, Jiahu Qin",
  "site_name": "arXiv",
  "published_at": "2026-06-08T14:46:43Z",
  "updated_at": "",
  "observed_at": "2026-06-10T05:52:40.703Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: CT-VAM: A Cerebello-Thalamic-Inspired Vision-Action Model for Efficient Visuomotor Control
Authors: Jiacheng Li, Yize Guo, Jiabin Guo, Qingchen Liu, Jiahu Qin
arXiv: 2606.09572
URL: https://arxiv.org/abs/2606.09572
Abstract:
Vision-language-action models have shown strong promise for robot manipulation, yet raw 

## Metadata Text
Manual source: CT-VAM: A Cerebello-Thalamic-Inspired Vision-Action Model for Efficient Visuomotor Control
Topic: Robot VLA, simulations, and physical general intelligence
Author: Jiacheng Li, Yize Guo, Jiabin Guo, Qingchen Liu, Jiahu Qin
Site: arXiv

## Source Text
Title: CT-VAM: A Cerebello-Thalamic-Inspired Vision-Action Model for Efficient Visuomotor Control
Authors: Jiacheng Li, Yize Guo, Jiabin Guo, Qingchen Liu, Jiahu Qin
arXiv: 2606.09572
URL: https://arxiv.org/abs/2606.09572
Abstract:
Vision-language-action models have shown strong promise for robot manipulation, yet raw language is primarily needed to specify task intent rather than to be repeatedly processed during high-frequency low-level execution. Motivated by this separation, we propose a cerebello-thalamic-inspired vision-action model (CT-VAM) for efficient task-conditioned visuomotor control. CT-VAM acts as a compact local execution policy that predicts action chunks from dualview visual observations, proprioception, and a lightweight task condition, potentially enabling a practical cloud-edge paradigm in which high-level semantic reasoning can be handled by large models while fast closed-loop control runs on local hardware. To fuse heterogeneous inputs effectively, CT-VAM introduces TARS (Thalamic Action Routing Stream), a stream-separated conditional attention decoder that independently routes action, visual and task streams, preventing dense sensory tokens from overwhelming compact task-relevant conditions. With only 68M parameters, CT-VAM achieves LIBERO success rates competitive with substantially larger VLA models, while reducing inference latency. Together with flow-consistent inpainting for asynchronous chunk execution, CT-VAM supports high-frequency control and demonstrates robust realworld deployment on resource-constrained robotic platforms.
