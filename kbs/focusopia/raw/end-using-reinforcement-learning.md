---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2008
focusopia_cluster_tags:
  - focusopia/cluster/end-using-reinforcement-learning-2008
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/end-using-reinforcement-learning-2008
---

# End Using Reinforcement Learning

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-d678b8d47b64",
  "source_nickname": "End Using Reinforcement Learning",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T04:25:36.009Z",
  "batch_id": "manual-2026-06-10-b9e46a1da782",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Towards End to End Motion Planning and Execution for Autonomous Underwater Vehicles Using Reinforcement Learning.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Towards End to End Motion Planning and Execution for Autonomous Underwater Vehicles Using Reinforcement Learning",
  "url": "https://arxiv.org/abs/2606.08513",
  "canonical_url": "https://arxiv.org/abs/2606.08513",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Elisei Shafer, Oren Gal",
  "site_name": "arXiv",
  "published_at": "2026-06-07T08:34:29Z",
  "updated_at": "",
  "observed_at": "2026-06-10T04:25:36.009Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Towards End to End Motion Planning and Execution for Autonomous Underwater Vehicles Using Reinforcement Learning
Authors: Elisei Shafer, Oren Gal
arXiv: 2606.08513
URL: https://arxiv.org/abs/2606.08513
Abstract:
Autonomous Underwater Vehicles (AUVs) traditionally rely on complex, heavily engineered pipelines for

## Metadata Text
Manual source: Towards End to End Motion Planning and Execution for Autonomous Underwater Vehicles Using Reinforcement Learning
Topic: Robot VLA, simulations, and physical general intelligence
Author: Elisei Shafer, Oren Gal
Site: arXiv

## Source Text
Title: Towards End to End Motion Planning and Execution for Autonomous Underwater Vehicles Using Reinforcement Learning
Authors: Elisei Shafer, Oren Gal
arXiv: 2606.08513
URL: https://arxiv.org/abs/2606.08513
Abstract:
Autonomous Underwater Vehicles (AUVs) traditionally rely on complex, heavily engineered pipelines for perception, path planning, and motion control. This paper explores the feasibility of an end-to-end Deep Reinforcement Learning (DRL) approach that maps raw sensor data directly to thruster commands, reducing manual engineering. We propose a hierarchical reinforcement learning (HRL) architecture splitting the problem into two Markov Decision Processes. A High-Level (HL) policy operating at 2Hz processes raw $84 \times 84$ pixel monocular camera frames, stacked $100 \times 100$ pixel forward-looking imaging sonar, and proprioceptive data to generate spatial subgoals. Simultaneously, a Low-Level (LL) policy operating at 10Hz converts these subgoals into thruster commands. The HL policy is trained using Reinforcement Learning from Prior Demonstrations (RLPD) within a modified Sample-Efficient Robotic Reinforcement Learning (SERL) framework, while the LL policy utilizes Soft Actor-Critic (SAC) combined with Hindsight Experience Replay (HER). Evaluated in the high-fidelity HoloOcean simulator, our method demonstrates successful obstacle avoidance, achieving trajectory lengths closely approximating (within 4% to 6% of) an $\text{RRT}^*$ planning baseline. Furthermore, the learned policy exhibits strong robustness to simulated sensor noise and decreased visibility. While the system navigates familiar geometries effectively, experiments reveal generalization limitations when encountering unvisited areas with novel obstacle shapes. Ultimately, this work demonstrates the promise of sample-efficient, end-to-end DRL for underwater navigation using minimal computational hardware.
