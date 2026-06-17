---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2291
focusopia_cluster_tags:
  - focusopia/cluster/vla-redirection-attacks-2291
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/vla-redirection-attacks-2291
---

# VLA Redirection Attacks

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-59fabc1a3686",
  "source_nickname": "VLA Redirection Attacks",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T01:29:17.531Z",
  "batch_id": "manual-2026-06-15-53453394c792",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Trajectory-Level Redirection Attacks on Vision-Language-Action Models.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Trajectory-Level Redirection Attacks on Vision-Language-Action Models",
  "url": "https://arxiv.org/abs/2606.12978",
  "canonical_url": "https://arxiv.org/abs/2606.12978",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Gokul Puthumanaillam, Vardhan Dongre, Pranay Thangeda, Hooshang Nayyeri, Dilek Hakkani-Tür, Melkior Ornik",
  "site_name": "arXiv",
  "published_at": "2026-06-11T07:12:17Z",
  "updated_at": "",
  "observed_at": "2026-06-15T01:29:17.531Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Trajectory-Level Redirection Attacks on Vision-Language-Action Models
Authors: Gokul Puthumanaillam, Vardhan Dongre, Pranay Thangeda, Hooshang Nayyeri, Dilek Hakkani-Tür, Melkior Ornik
arXiv: 2606.12978
URL: https://arxiv.org/abs/2606.12978

Abstract:
Vision-language-action (VLA) policies bring natural language 

## Metadata Text
Manual source: Trajectory-Level Redirection Attacks on Vision-Language-Action Models
Topic: Robot VLA, simulations, and physical general intelligence
Author: Gokul Puthumanaillam, Vardhan Dongre, Pranay Thangeda, Hooshang Nayyeri, Dilek Hakkani-Tür, Melkior Ornik
Site: arXiv

## Source Text
Title: Trajectory-Level Redirection Attacks on Vision-Language-Action Models
Authors: Gokul Puthumanaillam, Vardhan Dongre, Pranay Thangeda, Hooshang Nayyeri, Dilek Hakkani-Tür, Melkior Ornik
arXiv: 2606.12978
URL: https://arxiv.org/abs/2606.12978

Abstract:
Vision-language-action (VLA) policies bring natural language into closed-loop robot control, enabling robots to execute manipulation tasks directly from text instructions. The same interface gives text a recurring role in control because the prompt is reused at every replanning step, and each prompt-conditioned action changes the future observations on which the policy acts. Existing VLA attacks study adversarial prompts that elicit targeted low-level actions or make such actions persist across changing images. We identify a stronger trajectory-level failure mode: a prompt that still $\textit{appears}$ to specify the intended task but redirects the final physical outcome. We mathematically formalize this setting as $\textit{command-preserving trajectory redirection}$, a prompt-only threat model in which the attacker chooses one prompt before the episode, all policy and environment components remain fixed, and the prompt must stay close to the benign instruction while omitting target words and correction language. To find such prompts, we introduce an on-policy prompt search method that uses rollouts to discover perturbations whose closed-loop behavior tracks a target task while satisfying the command-preserving constraints. Experiments in simulation and on hardware show that near-benign prompt perturbations can redirect VLA rollouts to attacker-specified targets. These results expose a trajectory-level vulnerability in VLA instruction grounding: text that appears to preserve the intended command can still give an adversary control over the robot's final physical outcome. Project website: https://vla-redirection-attack.github.io/
