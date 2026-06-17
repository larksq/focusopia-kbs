---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2295
focusopia_cluster_tags:
  - focusopia/cluster/world-model-self-distillation-2295
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/world-model-self-distillation-2295
---

# World Model Self-Distillation

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-ced6c50c0c01",
  "source_nickname": "World Model Self-Distillation",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T03:45:57.957Z",
  "batch_id": "manual-2026-06-15-adf76f0932ab",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: World Model Self-Distillation: Training World Models to Solve General Tasks.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "World Model Self-Distillation: Training World Models to Solve General Tasks",
  "url": "https://arxiv.org/abs/2606.12072",
  "canonical_url": "https://arxiv.org/abs/2606.12072",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Sebastian Stapf, Pablo Acuaviva Huertos, Aram Davtyan, Paolo Favaro",
  "site_name": "arXiv",
  "published_at": "2026-06-10T13:40:19Z",
  "updated_at": "",
  "observed_at": "2026-06-15T03:45:57.957Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: World Model Self-Distillation: Training World Models to Solve General Tasks
Authors: Sebastian Stapf, Pablo Acuaviva Huertos, Aram Davtyan, Paolo Favaro
arXiv: 2606.12072
URL: https://arxiv.org/abs/2606.12072

Abstract:
Pretrained video generators are promising visual world models that exhibit emergent task-solv

## Metadata Text
Manual source: World Model Self-Distillation: Training World Models to Solve General Tasks
Topic: Robot VLA, simulations, and physical general intelligence
Author: Sebastian Stapf, Pablo Acuaviva Huertos, Aram Davtyan, Paolo Favaro
Site: arXiv

## Source Text
Title: World Model Self-Distillation: Training World Models to Solve General Tasks
Authors: Sebastian Stapf, Pablo Acuaviva Huertos, Aram Davtyan, Paolo Favaro
arXiv: 2606.12072
URL: https://arxiv.org/abs/2606.12072

Abstract:
Pretrained video generators are promising visual world models that exhibit emergent task-solving abilities; however, their reliance on detailed textual descriptions limits their direct use for planning and decision-making. Existing approaches either outsource this reasoning to language or vision-language models, or rely on supervised fine-tuning with paired task-execution videos, which are costly to collect and difficult to scale. We propose a scalable framework that elicits task-solving ability in such models by combining self-distillation with reinforcement learning. Given an unlabeled scene image, a vision-language model generates a candidate task and a detailed step-by-step solution. The solution conditions a pretrained video diffusion model, the Demonstrator; we distill its behavior into an Executor conditioned only on the image and a short task prompt. This transfers execution knowledge from caption-guided generation to instruction-conditioned task solving without curated task-video supervision. We further improve the Executor with reinforcement learning from VLM feedback, exploiting the asymmetry between judging whether a sampled video satisfies a task and generating the solution. Experiments on our proposed WorldTasks-Benchmark and the DreamGen robotics benchmark show that the Executor surpasses the Demonstrator under our VLM-based evaluation protocol and transfers competitively to robotic tasks.
