---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2163
focusopia_cluster_tags:
  - focusopia/cluster/view-level-evidence-id-2163
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/view-level-evidence-id-2163
---

# View-Level Evidence ID

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-69713ede54ec",
  "source_nickname": "View-Level Evidence ID",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T06:44:23.198Z",
  "batch_id": "manual-2026-06-10-ab1ac618be72",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Where Does the Answer Come From? Benchmarking View-Level Visual Evidence Identification in Multi-View MLLMs for Autonomous Driving.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Where Does the Answer Come From? Benchmarking View-Level Visual Evidence Identification in Multi-View MLLMs for Autonomous Driving",
  "url": "https://arxiv.org/abs/2606.09644",
  "canonical_url": "https://arxiv.org/abs/2606.09644",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Yimu Wang, Yee Man Choi, Barry Zhang, Mozhgan Nasr Azadani, Sean Sedwards, Krzysztof Czarnecki",
  "site_name": "arXiv",
  "published_at": "2026-06-08T15:39:06Z",
  "updated_at": "",
  "observed_at": "2026-06-10T06:44:23.198Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Where Does the Answer Come From? Benchmarking View-Level Visual Evidence Identification in Multi-View MLLMs for Autonomous Driving
Authors: Yimu Wang, Yee Man Choi, Barry Zhang, Mozhgan Nasr Azadani, Sean Sedwards, Krzysztof Czarnecki
arXiv: 2606.09644
URL: https://arxiv.org/abs/2606.09644
Abstract:
Multimodal l

## Metadata Text
Manual source: Where Does the Answer Come From? Benchmarking View-Level Visual Evidence Identification in Multi-View MLLMs for Autonomous Driving
Topic: Robot VLA, simulations, and physical general intelligence
Author: Yimu Wang, Yee Man Choi, Barry Zhang, Mozhgan Nasr Azadani, Sean Sedwards, Krzysztof Czarnecki
Site: arXiv

## Source Text
Title: Where Does the Answer Come From? Benchmarking View-Level Visual Evidence Identification in Multi-View MLLMs for Autonomous Driving
Authors: Yimu Wang, Yee Man Choi, Barry Zhang, Mozhgan Nasr Azadani, Sean Sedwards, Krzysztof Czarnecki
arXiv: 2606.09644
URL: https://arxiv.org/abs/2606.09644
Abstract:
Multimodal large language models (MLLMs) achieve strong results on visual reasoning benchmarks, but answer accuracy alone does not indicate whether a model relied on the correct visual evidence. This gap is particularly important in multi-view driving scenes used for autonomous driving, where a model can produce a plausible answer while grounding it in the wrong camera view. We introduce a multi-view visual question answering benchmark for evaluating evidence-source identification: given six synchronized NuScenes views and a question, the model must identify the supporting camera view and answer the question. The benchmark contains 122 conflict-centric question-answer pairs from 73 scenes, spanning causality, counterfactual reasoning, and intent prediction. View labels are proposed by an automatic conflict-mining pipeline and manually verified by annotators. We evaluate three settings: camera-view selection, oracle QA given the golden view, and joint prediction in which the model selects a view and answers in one pass. Answers are evaluated in both multiple-choice and free-form formats, using exact match for structured predictions and an LLM judge for free-form responses. By explicitly separating visual-source identification from answer correctness, the benchmark exposes grounding failures that answer-only evaluation misses.
