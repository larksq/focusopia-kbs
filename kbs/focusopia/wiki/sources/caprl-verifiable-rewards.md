---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2233
focusopia_cluster_tags:
  - focusopia/cluster/caprl-verifiable-rewards-2233
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/caprl-verifiable-rewards-2233
---

# CapRL++ Verifiable Rewards

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-9dd083259d5d",
  "source_nickname": "CapRL++ Verifiable Rewards",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "ai-agents-autonomy-and-verification",
  "topic_title": "AI agents, autonomy, and verification",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T07:54:14.132Z",
  "batch_id": "manual-2026-06-10-320395f13475",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for AI agents, autonomy, and verification: CapRL++: Unified Reinforcement Learning with Verifiable Rewards for Dense Image and Video Captioning.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "CapRL++: Unified Reinforcement Learning with Verifiable Rewards for Dense Image and Video Captioning",
  "url": "https://arxiv.org/abs/2606.09393",
  "canonical_url": "https://arxiv.org/abs/2606.09393",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "AI agents, autonomy, and verification",
  "source_parser_type": "manual-long-text",
  "author": "Penghui Yang, Long Xing, Xiaoyi Dong, Yuhang Zang, Yuhang Cao, Yibin Wang, Yujie Zhou, Jiazi Bu, Jianze Liang, Qidong Huang, Jiaqi Wang, Feng Wu, Dahua Lin",
  "site_name": "arXiv",
  "published_at": "2026-06-08T12:09:20Z",
  "updated_at": "",
  "observed_at": "2026-06-10T07:54:14.132Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: CapRL++: Unified Reinforcement Learning with Verifiable Rewards for Dense Image and Video Captioning
Authors: Penghui Yang, Long Xing, Xiaoyi Dong, Yuhang Zang, Yuhang Cao, Yibin Wang, Yujie Zhou, Jiazi Bu, Jianze Liang, Qidong Huang, Jiaqi Wang, Feng Wu, Dahua Lin
arXiv: 2606.09393
URL: https://arxiv.org/abs/26

## Metadata Text
Manual source: CapRL++: Unified Reinforcement Learning with Verifiable Rewards for Dense Image and Video Captioning
Topic: AI agents, autonomy, and verification
Author: Penghui Yang, Long Xing, Xiaoyi Dong, Yuhang Zang, Yuhang Cao, Yibin Wang, Yujie Zhou, Jiazi Bu, Jianze Liang, Qidong Huang, Jiaqi Wang, Feng Wu, Dahua Lin
Site: arXiv

## Source Text
Title: CapRL++: Unified Reinforcement Learning with Verifiable Rewards for Dense Image and Video Captioning
Authors: Penghui Yang, Long Xing, Xiaoyi Dong, Yuhang Zang, Yuhang Cao, Yibin Wang, Yujie Zhou, Jiazi Bu, Jianze Liang, Qidong Huang, Jiaqi Wang, Feng Wu, Dahua Lin
arXiv: 2606.09393
URL: https://arxiv.org/abs/2606.09393
Abstract:
Image and video captioning are fundamental tasks that bridge the visual and linguistic domains, playing a critical role in pre-training Large Vision-Language Models (LVLMs). Current state-of-the-art captioning models are typically trained with Supervised Fine-Tuning (SFT), a paradigm that relies on expensive, non-scalable annotations and often causes models to memorize specific ground-truth answers, limiting their generality and ability to generate diverse, creative descriptions. To overcome these limitations, we propose applying Reinforcement Learning with Verifiable Rewards (RLVR) to the open-ended task of multimodal captioning. We introduce Captioning Reinforcement Learning++ (CapRL++), a novel reference-free training framework that redefines caption quality through its utility: a high-quality caption should enable a non-visual language model to accurately answer questions about the corresponding visual content. CapRL++ employs a decoupled two-stage pipeline where an LVLM generates a caption, and the objective reward is derived from the accuracy of a separate, vision-free LLM answering Multiple-Choice Questions based solely on that caption. Evaluations on more than 20 image and video benchmarks show that CapRL++ improves dense caption quality and strengthens caption-based pretraining across tasks such as spatial and temporal understanding. Pretraining on scalable image and video caption datasets annotated by CapRL++ yields substantial downstream gains. Furthermore, within the Prism Framework for caption quality evaluation, compact models trained with CapRL++ achieve dense captioning performance comparable to substantially larger models such as Qwen2.5-VL-72B and Qwen3-VL-235B-A22B. These results validate that CapRL++ effectively trains models to produce generalizable, high-fidelity descriptions, establishing a robust foundation beyond the limitations of traditional SFT.
