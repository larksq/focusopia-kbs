---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2374
focusopia_cluster_tags:
  - focusopia/cluster/repwam-action-tokenizers-2374
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/repwam-action-tokenizers-2374
---

# RepWAM Action Tokenizers

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-abb797e8d4fb",
  "source_nickname": "RepWAM Action Tokenizers",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T00:54:53.729Z",
  "batch_id": "manual-2026-06-15-b17b445e3620",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: RepWAM: World Action Modeling with Representation Visual-Action Tokenizers.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "RepWAM: World Action Modeling with Representation Visual-Action Tokenizers",
  "url": "https://arxiv.org/abs/2606.13674",
  "canonical_url": "https://arxiv.org/abs/2606.13674",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Junke Wang, Qihang Zhang, Shuai Yang, Yiming Luo, Yujun Shen, Zuxuan Wu, Yu-Gang Jiang, Yinghao Xu",
  "site_name": "arXiv",
  "published_at": "2026-06-11T17:59:43Z",
  "updated_at": "",
  "observed_at": "2026-06-15T00:54:53.729Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: RepWAM: World Action Modeling with Representation Visual-Action Tokenizers
Authors: Junke Wang, Qihang Zhang, Shuai Yang, Yiming Luo, Yujun Shen, Zuxuan Wu, Yu-Gang Jiang, Yinghao Xu
arXiv: 2606.13674
URL: https://arxiv.org/abs/2606.13674

Abstract:
This work presents RepWAM, a representation-centric world actio

## Metadata Text
Manual source: RepWAM: World Action Modeling with Representation Visual-Action Tokenizers
Topic: Robot VLA, simulations, and physical general intelligence
Author: Junke Wang, Qihang Zhang, Shuai Yang, Yiming Luo, Yujun Shen, Zuxuan Wu, Yu-Gang Jiang, Yinghao Xu
Site: arXiv

## Source Text
Title: RepWAM: World Action Modeling with Representation Visual-Action Tokenizers
Authors: Junke Wang, Qihang Zhang, Shuai Yang, Yiming Luo, Yujun Shen, Zuxuan Wu, Yu-Gang Jiang, Yinghao Xu
arXiv: 2606.13674
URL: https://arxiv.org/abs/2606.13674

Abstract:
This work presents RepWAM, a representation-centric world action model (WAM) built on representation visual-action tokenizers. Existing WAMs typically inherit reconstruction-oriented video tokenizers from pretrained video generation models. Although these tokenizers preserve visual fidelity, pixel reconstruction alone provides limited guidance for learning instruction-following dynamics that connect future prediction with robot control. To address this, we explore a semantic visual-action latent space for representation-centric world action modeling. Specifically, we train a representation visual-action tokenizer that maps visual inputs into aligned visual and latent action tokens. We then pretrain our WAM to jointly model future visual states and the latent actions that connect them under language instructions, followed by adaptation to real robot trajectories for closed-loop manipulation. Experiments on real-world manipulation tasks and simulation benchmarks show that RepWAM delivers strong performance across diverse manipulation settings, while ablations highlight the value of semantic visual-action tokenization over reconstruction-oriented alternatives. These results establish representation visual-action tokenization as a promising foundation for world action models and a step toward generalist robot policies. Code and weights will be available at https://github.com/wdrink/RepWAM.
