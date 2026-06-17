---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2369
focusopia_cluster_tags:
  - focusopia/cluster/navwam-goal-navigation-2369
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/navwam-goal-navigation-2369
---

# NavWAM Goal Navigation

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-c1ba779ad2c0",
  "source_nickname": "NavWAM Goal Navigation",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T01:02:09.217Z",
  "batch_id": "manual-2026-06-15-9af22c49d9d0",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: NavWAM: A Navigation World Action Model for Goal-Conditioned Visual Navigation.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "NavWAM: A Navigation World Action Model for Goal-Conditioned Visual Navigation",
  "url": "https://arxiv.org/abs/2606.13494",
  "canonical_url": "https://arxiv.org/abs/2606.13494",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Daichi Azuma, Taiki Miyanishi, Koya Sakamoto, Shuhei Kurita, Yaonan Zhu, Petr Khrapchenkov, Motoaki Kawanabe, Yusuke Iwasawa, Yutaka Matsuo",
  "site_name": "arXiv",
  "published_at": "2026-06-11T15:44:36Z",
  "updated_at": "",
  "observed_at": "2026-06-15T01:02:09.217Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: NavWAM: A Navigation World Action Model for Goal-Conditioned Visual Navigation
Authors: Daichi Azuma, Taiki Miyanishi, Koya Sakamoto, Shuhei Kurita, Yaonan Zhu, Petr Khrapchenkov, Motoaki Kawanabe, Yusuke Iwasawa, Yutaka Matsuo
arXiv: 2606.13494
URL: https://arxiv.org/abs/2606.13494

Abstract:
Goal-conditioned v

## Metadata Text
Manual source: NavWAM: A Navigation World Action Model for Goal-Conditioned Visual Navigation
Topic: Robot VLA, simulations, and physical general intelligence
Author: Daichi Azuma, Taiki Miyanishi, Koya Sakamoto, Shuhei Kurita, Yaonan Zhu, Petr Khrapchenkov, Motoaki Kawanabe, Yusuke Iwasawa, Yutaka Matsuo
Site: arXiv

## Source Text
Title: NavWAM: A Navigation World Action Model for Goal-Conditioned Visual Navigation
Authors: Daichi Azuma, Taiki Miyanishi, Koya Sakamoto, Shuhei Kurita, Yaonan Zhu, Petr Khrapchenkov, Motoaki Kawanabe, Yusuke Iwasawa, Yutaka Matsuo
arXiv: 2606.13494
URL: https://arxiv.org/abs/2606.13494

Abstract:
Goal-conditioned visual navigation requires a robot to act under partial observability by anticipating how its motion will change the future egocentric view and whether that change brings it closer to the goal. Navigation world models provide such visual foresight, but they remain prediction modules that require an external planner to convert predicted futures into closed-loop control. We propose Navigation World Action Model (NavWAM), a diffusion-transformer policy that turns navigation world-model prediction into executable action by representing future observations, goal-progress values, and action chunks in a shared latent sequence. By learning future prediction jointly with the action and value targets that determine closed-loop behavior, NavWAM makes visual foresight directly usable for robot control. We build NavWAM through simulation pretraining and real-robot adaptation, and evaluate it on image-goal navigation against planning-based world models and a representative direct navigation policy. Across offline benchmarks and closed-loop real-robot deployment, NavWAM improves over planning-based world-model baselines in our evaluations while using the default policy mode without CEM-style action search. Project page: https://dachii-azm.github.io/navwam/
