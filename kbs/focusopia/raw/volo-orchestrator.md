---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-1957
focusopia_cluster_tags:
  - focusopia/cluster/volo-orchestrator-1957
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/volo-orchestrator-1957
---

# VoLo Orchestrator

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-6b0e617e9b49",
  "source_nickname": "VoLo Orchestrator",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robots, VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T00:46:38.160Z",
  "batch_id": "manual-2026-06-10-ee0b9d9e7c39",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robots, VLA, simulations, and physical general intelligence: VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation",
  "url": "https://arxiv.org/abs/2606.07723",
  "canonical_url": "https://arxiv.org/abs/2606.07723",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robots, VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Siyi Chen, Hugo Hadfield, Alex Zook, Mikaela Angelina Uy, Chan Hee Song, Erwin Coumans, Xuning Yang, Faisal Ladhak, Qing Qu, Stan Birchfield, Jonathan Tremblay, Valts Blukis",
  "site_name": "arXiv",
  "published_at": "2026-06-05T16:21:27Z",
  "updated_at": "",
  "observed_at": "2026-06-10T00:46:38.160Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation
Authors: Siyi Chen, Hugo Hadfield, Alex Zook, Mikaela Angelina Uy, Chan Hee Song, Erwin Coumans, Xuning Yang, Faisal Ladhak, Qing Qu, Stan Birchfield, Jonathan Tremblay, Valts Blukis
arXiv: https://arxiv.org/abs/2606.07723
Published: 202

## Metadata Text
Manual source: VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation
Topic: Robots, VLA, simulations, and physical general intelligence
Author: Siyi Chen, Hugo Hadfield, Alex Zook, Mikaela Angelina Uy, Chan Hee Song, Erwin Coumans, Xuning Yang, Faisal Ladhak, Qing Qu, Stan Birchfield, Jonathan Tremblay, Valts Blukis
Site: arXiv

## Source Text
Title: VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation
Authors: Siyi Chen, Hugo Hadfield, Alex Zook, Mikaela Angelina Uy, Chan Hee Song, Erwin Coumans, Xuning Yang, Faisal Ladhak, Qing Qu, Stan Birchfield, Jonathan Tremblay, Valts Blukis
arXiv: https://arxiv.org/abs/2606.07723
Published: 2026-06-05
Selection rationale: Physical orchestration for open-vocabulary long-horizon manipulation; directly connects VLM/VLA/WAM tool orchestration with timing, monitoring, and recovery.
Abstract: Open-vocabulary long-horizon manipulation requires robots to reason over flexible instructions and complex multi-object scenes while adaptively planning, executing, monitoring, and recovering from failures. We address these demands with a closed agent loop in which a VLM orchestrates heterogeneous robot capabilities as interruptible tools. Unlike in virtual AI agents, the timing of decisions, actions and tool calls is important in a physical world that does not pause for reasoning. We refer to this setting as Physical Orchestration, and propose VoLoAgent, a VLM that plans, monitors, and recovers by treating a VLA/WAM as an interruptible tool it steers mid-rollout alongside vision models and action primitives. To evaluate these long-horizon capabilities, we introduce RoboVoLo, a high-fidelity benchmark for open-vocabulary long-horizon manipulation across common sense, memory/state tracking, complex references, and world knowledge, with both task-level success and failure-mode diagnostics. Experiments show VoLoAgent substantially outperforms single VLA/VLM or tool-based systems, with validation on real-robot experiments. Project page: https://chicychen.github.io/VoLo/
