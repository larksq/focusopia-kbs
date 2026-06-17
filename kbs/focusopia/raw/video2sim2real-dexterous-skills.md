---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-1956
focusopia_cluster_tags:
  - focusopia/cluster/video2sim2real-dexterous-skills-1956
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/video2sim2real-dexterous-skills-1956
---

# Video2Sim2Real Dexterous Skills

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-23895b6b57f4",
  "source_nickname": "Video2Sim2Real Dexterous Skills",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robots, VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T01:04:01.837Z",
  "batch_id": "manual-2026-06-10-c7bc877e3759",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robots, VLA, simulations, and physical general intelligence: Video2Sim2Real: Full-Stack Autonomous Dexterous Skill Acquisition from a Single Human Video.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Video2Sim2Real: Full-Stack Autonomous Dexterous Skill Acquisition from a Single Human Video",
  "url": "https://arxiv.org/abs/2606.08828",
  "canonical_url": "https://arxiv.org/abs/2606.08828",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robots, VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Yunhai Han, Jianuo Qiu, Linhao Bai, Ziyu Xiao, Zihang Zeng, Yangcen Liu, Zhaodong Yang, Shalin Jain, Wenrui Ma, Jiaqi Fu, Yuqian Zheng, Manisha Natarajan, Muhammad Zubair Irshad, Kenneth Shaw, Matthew Gombolay, Zsolt Kira, Harish Ravichandar",
  "site_name": "arXiv",
  "published_at": "2026-06-07T20:45:47Z",
  "updated_at": "",
  "observed_at": "2026-06-10T01:04:01.837Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Video2Sim2Real: Full-Stack Autonomous Dexterous Skill Acquisition from a Single Human Video
Authors: Yunhai Han, Jianuo Qiu, Linhao Bai, Ziyu Xiao, Zihang Zeng, Yangcen Liu, Zhaodong Yang, Shalin Jain, Wenrui Ma, Jiaqi Fu, Yuqian Zheng, Manisha Natarajan, Muhammad Zubair Irshad, Kenneth Shaw, Matthew Gombolay, Z

## Metadata Text
Manual source: Video2Sim2Real: Full-Stack Autonomous Dexterous Skill Acquisition from a Single Human Video
Topic: Robots, VLA, simulations, and physical general intelligence
Author: Yunhai Han, Jianuo Qiu, Linhao Bai, Ziyu Xiao, Zihang Zeng, Yangcen Liu, Zhaodong Yang, Shalin Jain, Wenrui Ma, Jiaqi Fu, Yuqian Zheng, Manisha Natarajan, Muhammad Zubair Irshad, Kenneth Shaw, Matthew Gombolay, Zsolt Kira, Harish Ravichandar
Site: arXiv

## Source Text
Title: Video2Sim2Real: Full-Stack Autonomous Dexterous Skill Acquisition from a Single Human Video
Authors: Yunhai Han, Jianuo Qiu, Linhao Bai, Ziyu Xiao, Zihang Zeng, Yangcen Liu, Zhaodong Yang, Shalin Jain, Wenrui Ma, Jiaqi Fu, Yuqian Zheng, Manisha Natarajan, Muhammad Zubair Irshad, Kenneth Shaw, Matthew Gombolay, Zsolt Kira, Harish Ravichandar
arXiv: https://arxiv.org/abs/2606.08828
Published: 2026-06-07
Selection rationale: Video-to-sim-to-real dexterous skill acquisition from a single human video; strong fit for learning from video, sim-to-real, and embodiment transfer.
Abstract: Human manipulation videos are a convenient and intuitive source for robot learning. However, directly transferring human dexterity to robots remains challenging due to perception errors and embodiment gap. To address this, we introduce Video2Sim2Real, a full-stack framework for autonomous skill acquisition from a single human manipulation video. Our framework first uses off-the-shelf foundation models to reconstruct a simulator-ready digital twin and extract robot and object motion priors. Rather than treating the extracted robot motion as a reliable reference throughout execution, our key idea is to recover and leverage the most fundamental sources of supervision from the demonstrated skill: We identify object-centric keyframes to optimize the corresponding robot configurations using object information from the simulator, and use these configurations as anchors that refine the robot motion such that it ultimately has the desired impact on the environment. To bridge the remaining sim-to-real gap, we introduce a sim-to-real strategy that decouples robustness to noisy and incomplete perception from variations in hand-object interaction dynamics. Specifically, we learn to recalibrate robot configurations from noisy real-world point clouds via IL, and leverage residual RL to perform local finger-level adaptations to ensure for robust and effective interactions. Finally, a collision-aware motion planning module enables spatial generalization to novel object configurations. Across several everyday manipulation tasks, Video2Sim2Real improves simulated task success, safety, and trajectory coherence over numerous baselines, and achieves better sim-to-real transfer than existing techniques. These results demonstrate a promising path toward autonomous dexterous skill acquisition from human videos.
