---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2227
focusopia_cluster_tags:
  - focusopia/cluster/vessel-trajectory-llm-forecasting-2227
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/vessel-trajectory-llm-forecasting-2227
---

# Vessel Trajectory LLM Forecasting

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-464ba47d065b",
  "source_nickname": "Vessel Trajectory LLM Forecasting",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "ai-agents-autonomy-and-verification",
  "topic_title": "AI agents, autonomy, and verification",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T08:12:13.759Z",
  "batch_id": "manual-2026-06-10-de37355c58bf",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for AI agents, autonomy, and verification: Towards Long-Horizon Vessel Trajectory and Destination Forecasting with Reasoning Large Language Models.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Towards Long-Horizon Vessel Trajectory and Destination Forecasting with Reasoning Large Language Models",
  "url": "https://arxiv.org/abs/2606.08633",
  "canonical_url": "https://arxiv.org/abs/2606.08633",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "AI agents, autonomy, and verification",
  "source_parser_type": "manual-long-text",
  "author": "Hongwei Wang, Miao Zhou, Fengde Wang, Yuting Wang, Jiewen Yu, Jun-Yan He, Bohao Qu, Wanbing Zhang, Xiuju Fu, Qing Guo, Zipei Fan, Yingying Xing, Yi Yuan",
  "site_name": "arXiv",
  "published_at": "2026-06-07T13:55:11Z",
  "updated_at": "",
  "observed_at": "2026-06-10T08:12:13.759Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Towards Long-Horizon Vessel Trajectory and Destination Forecasting with Reasoning Large Language Models
Authors: Hongwei Wang, Miao Zhou, Fengde Wang, Yuting Wang, Jiewen Yu, Jun-Yan He, Bohao Qu, Wanbing Zhang, Xiuju Fu, Qing Guo, Zipei Fan, Yingying Xing, Yi Yuan
arXiv: 2606.08633
URL: https://arxiv.org/abs/26

## Metadata Text
Manual source: Towards Long-Horizon Vessel Trajectory and Destination Forecasting with Reasoning Large Language Models
Topic: AI agents, autonomy, and verification
Author: Hongwei Wang, Miao Zhou, Fengde Wang, Yuting Wang, Jiewen Yu, Jun-Yan He, Bohao Qu, Wanbing Zhang, Xiuju Fu, Qing Guo, Zipei Fan, Yingying Xing, Yi Yuan
Site: arXiv

## Source Text
Title: Towards Long-Horizon Vessel Trajectory and Destination Forecasting with Reasoning Large Language Models
Authors: Hongwei Wang, Miao Zhou, Fengde Wang, Yuting Wang, Jiewen Yu, Jun-Yan He, Bohao Qu, Wanbing Zhang, Xiuju Fu, Qing Guo, Zipei Fan, Yingying Xing, Yi Yuan
arXiv: 2606.08633
URL: https://arxiv.org/abs/2606.08633
Abstract:
Long-horizon maritime trajectory prediction is important for shipping management, logistics planning, and maritime risk analysis, yet month-level forecasting remains insufficiently studied. Existing deep learning methods mainly focus on short- and mid-term coordinate extrapolation and often struggle to preserve route feasibility and destination correctness over extended horizons. This paper investigates joint long-horizon vessel trajectory and destination forecasting with reasoning-capable large language models, and develops a Maritime LLM post-training framework based on Reinforcement Learning with Verifiable Reward (RLVR). An AIS-based benchmark is constructed with 60-day historical trajectories and 30-day forecasting horizons, where trajectories are converted into semantic textual representations for RL prompt construction. RLVR aligns LLMs with maritime forecasting objectives by enforcing physical validity, providing early-weighted trajectory supervision, and evaluating destination correctness through hierarchical matching and curriculum learning. Experimental results show that RLVR-trained LLMs substantially improve over zero-shot LLMs and representative deep learning baselines, especially on destination-related metrics. Among the evaluated RLVR-trained variants, 4B LLMs achieve the best overall performance, suggesting that reward-compatible optimization and task-specific capacity matching are more important than simply using larger 8B or 14B LLMs. The results also show that LSTM remains a strong deep learning baseline under limited fine-tuning data, while Transformer-style spatio-temporal models typically require larger datasets and richer structured inputs. Overall, this work advances semantic, verifier-aligned maritime forecasting for operational decision support.
