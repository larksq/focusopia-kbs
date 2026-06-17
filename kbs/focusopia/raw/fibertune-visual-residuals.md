---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2009
focusopia_cluster_tags:
  - focusopia/cluster/fibertune-visual-residuals-2009
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/fibertune-visual-residuals-2009
---

# FiberTune Visual Residuals

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-64970ca6b503",
  "source_nickname": "FiberTune Visual Residuals",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T03:40:19.648Z",
  "batch_id": "manual-2026-06-10-0d0e82c1ef5c",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: FiberTune: Preserving Action-Fiber Visual Residuals in Vision-Language-Action Fine-Tuning.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "FiberTune: Preserving Action-Fiber Visual Residuals in Vision-Language-Action Fine-Tuning",
  "url": "https://arxiv.org/abs/2606.08653",
  "canonical_url": "https://arxiv.org/abs/2606.08653",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Haihao Lin, Xiangsheng Huang, Xiao Yang, Weibang Zhou, Yiqi Zhang, Bo Yang, Simin Zeng, Jiawei Yang, Zhengyang Wang, Jiahui Du",
  "site_name": "arXiv",
  "published_at": "2026-06-07T14:41:22Z",
  "updated_at": "",
  "observed_at": "2026-06-10T03:40:19.648Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: FiberTune: Preserving Action-Fiber Visual Residuals in Vision-Language-Action Fine-Tuning
Authors: Haihao Lin, Xiangsheng Huang, Xiao Yang, Weibang Zhou, Yiqi Zhang, Bo Yang, Simin Zeng, Jiawei Yang, Zhengyang Wang, Jiahui Du
arXiv: 2606.08653
URL: https://arxiv.org/abs/2606.08653
Abstract:
Action-supervised fin

## Metadata Text
Manual source: FiberTune: Preserving Action-Fiber Visual Residuals in Vision-Language-Action Fine-Tuning
Topic: Robot VLA, simulations, and physical general intelligence
Author: Haihao Lin, Xiangsheng Huang, Xiao Yang, Weibang Zhou, Yiqi Zhang, Bo Yang, Simin Zeng, Jiawei Yang, Zhengyang Wang, Jiahui Du
Site: arXiv

## Source Text
Title: FiberTune: Preserving Action-Fiber Visual Residuals in Vision-Language-Action Fine-Tuning
Authors: Haihao Lin, Xiangsheng Huang, Xiao Yang, Weibang Zhou, Yiqi Zhang, Bo Yang, Simin Zeng, Jiawei Yang, Zhengyang Wang, Jiahui Du
arXiv: 2606.08653
URL: https://arxiv.org/abs/2606.08653
Abstract:
Action-supervised fine-tuning of vision-language-action (VLA) policies fits demonstrations effectively but constrains only the directions that change predicted actions, leaving visual structure consistent across action-equivalent states free to collapse. We formalize this as residual visual collapse along local action fibers and propose FiberTune, a training-time objective that preserves teacher-structured visual residuals without adding inference-time overhead. FiberTune uses an online action probe to estimate action-predictive feature directions, filters them from intermediate visual-token representations, and aligns the resulting probe-filtered residuals to a frozen visual teacher while regularizing their effective rank. Under identical training conditions, FiberTune improves over task-loss-only fine-tuning in every one of six controlled simulation settings spanning two benchmarks and two architectures (pi_0.5 and OpenVLA-OFT), as well as on physical SO-101 pick-place; representative gains include +10.7 percentage points SR(5) on long-horizon CALVIN ABC-to-D and physical SO-101 task success rising from 72.7% to 78.1%. Residual diagnostics show that these gains coincide with increased probe-filtered residual teacher alignment and effective rank, consistent with the action-fiber motivation.
