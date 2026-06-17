---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-1995
focusopia_cluster_tags:
  - focusopia/cluster/complexconstraints-rubrics-1995
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/complexconstraints-rubrics-1995
---

# ComplexConstraints Rubrics

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-528f6db3e0ee",
  "source_nickname": "ComplexConstraints Rubrics",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "ai-agents-autonomy-and-verification",
  "topic_title": "AI agents, autonomy, and verification",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T07:34:03.665Z",
  "batch_id": "manual-2026-06-10-1f97b3ab5143",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for AI agents, autonomy, and verification: ComplexConstraints and Beyond: Expert Rubrics for RLVR.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "ComplexConstraints and Beyond: Expert Rubrics for RLVR",
  "url": "https://arxiv.org/abs/2606.09118",
  "canonical_url": "https://arxiv.org/abs/2606.09118",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "AI agents, autonomy, and verification",
  "source_parser_type": "manual-long-text",
  "author": "Sushant Mehta, Liudas Panavas, Edwin Chen",
  "site_name": "arXiv",
  "published_at": "2026-06-08T07:11:56Z",
  "updated_at": "",
  "observed_at": "2026-06-10T07:34:03.665Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: ComplexConstraints and Beyond: Expert Rubrics for RLVR
Authors: Sushant Mehta, Liudas Panavas, Edwin Chen
arXiv: 2606.09118
URL: https://arxiv.org/abs/2606.09118
Abstract:
As LLM capabilities advance rapidly, the evaluation methods used to assess them increasingly lag behind. Traditional benchmarks relied on pro

## Metadata Text
Manual source: ComplexConstraints and Beyond: Expert Rubrics for RLVR
Topic: AI agents, autonomy, and verification
Author: Sushant Mehta, Liudas Panavas, Edwin Chen
Site: arXiv

## Source Text
Title: ComplexConstraints and Beyond: Expert Rubrics for RLVR
Authors: Sushant Mehta, Liudas Panavas, Edwin Chen
arXiv: 2606.09118
URL: https://arxiv.org/abs/2606.09118
Abstract:
As LLM capabilities advance rapidly, the evaluation methods used to assess them increasingly lag behind. Traditional benchmarks relied on programmatic verification of narrow, surface-level constraints, but real-world instruction following and agentic tasks demand assessment of nuanced, context-dependent behaviors that resist simple scripted checks. We present a systematic analysis of expert-curated rubric-based evaluation as an alternative paradigm, drawing on empirical evidence from two domains: complex instruction following and enterprise agentic tasks. We first articulate five design principles for constructing high-quality rubrics, including Maximum Viable Atomicity, intent-aware criterion design, and iterative LLM-judge calibration. To validate these principles, we introduce ComplexConstraints, a new expert-curated instruction-following dataset in which each prompt is paired with 10-40 atomic rubric criteria. We demonstrate that these expert rubrics are not only better evaluation instruments but also highly effective training signals: training on approximately 1,000 ComplexConstraints examples yields +15.5% improvement for a 4B-parameter model and +12.2% for a 235B-parameter model on instruction following, while single-epoch RL training on a rubric-graded enterprise environment produces gains that transfer to out-of-distribution benchmarks the model was never trained on (+4.5% BFCL, +7.4% Tau2-Bench, +6.8% Tool-Decathlon). Our findings establish that expert-authored rubrics improve both the measurement and the development of frontier LLM capabilities, serving as effective evaluation and RL training signals.
