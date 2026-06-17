# Mu0 Trace World Model

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-171d3e05ab2a",
  "source_nickname": "Mu0 Trace World Model",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T07:31:39.833Z",
  "batch_id": "manual-2026-06-15-52c2737a67e4",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: $μ_0$: A Scalable 3D Interaction-Trace World Model.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "$μ_0$: A Scalable 3D Interaction-Trace World Model",
  "url": "https://arxiv.org/abs/2606.13769",
  "canonical_url": "https://arxiv.org/abs/2606.13769",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Seungjae Lee, Yoonkyo Jung, Jusuk Lee, Jonghun Shin, Amir Hossein Shahidzadeh, Yao-Chih Lee, H. Jin Kim, Jia-Bin Huang, Furong Huang",
  "site_name": "arXiv",
  "published_at": "2026-06-11T17:59:56Z",
  "updated_at": "",
  "observed_at": "2026-06-15T07:31:39.833Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: $μ_0$: A Scalable 3D Interaction-Trace World Model
Authors: Seungjae Lee, Yoonkyo Jung, Jusuk Lee, Jonghun Shin, Amir Hossein Shahidzadeh, Yao-Chih Lee, H. Jin Kim, Jia-Bin Huang, Furong Huang
arXiv: 2606.13769
URL: https://arxiv.org/abs/2606.13769

Abstract:
World models that capture how actions induce physical

## Metadata Text
Manual source: $μ_0$: A Scalable 3D Interaction-Trace World Model
Topic: Robot VLA, simulations, and physical general intelligence
Author: Seungjae Lee, Yoonkyo Jung, Jusuk Lee, Jonghun Shin, Amir Hossein Shahidzadeh, Yao-Chih Lee, H. Jin Kim, Jia-Bin Huang, Furong Huang
Site: arXiv

## Source Text
Title: $μ_0$: A Scalable 3D Interaction-Trace World Model
Authors: Seungjae Lee, Yoonkyo Jung, Jusuk Lee, Jonghun Shin, Amir Hossein Shahidzadeh, Yao-Chih Lee, H. Jin Kim, Jia-Bin Huang, Furong Huang
arXiv: 2606.13769
URL: https://arxiv.org/abs/2606.13769

Abstract:
World models that capture how actions induce physical change enable scalable robot learning without reliance on embodiment-specific action labels. Pixel-space video models provide broad visual priors but expend model capacity on dense appearance reconstruction, while direct action models require embodiment-specific labels that hinder scalability. We present $μ_0$, a scalable world model based on 3D traces. Rather than predicting dense pixels or directly modeling actions, $μ_0$ forecasts smooth 3D trajectories for salient interaction points such as objects, tools, hands, and contact regions, yielding a compact, embodiment-agnostic motion interface. To enable training from diverse video sources, our TraceExtract system automatically extracts 3D supervision by selecting keypoints, constructing globally aligned traces, and associating motion segments with hierarchical language captions. This TraceExtract supervision pretrains $μ_0$ by combining a pretrained vision-language backbone with a modular trace expert, which represents each query via B-spline control points and predicts future traces. Experiments show that $μ_0$ outperforms baselines in both 2D and 3D trace prediction, including trace prediction models and tokenized VLM methods. Because $μ_0$ is frozen and reusable, it can be paired with action experts for downstream robot embodiments. Despite action-free pretraining, the resulting trace-conditioned policies achieve performance competitive with VLA models pretrained with action supervision, such as $π_0$. These results establish 3D traces as a scalable and transferable representation for cross-embodiment manipulation.
