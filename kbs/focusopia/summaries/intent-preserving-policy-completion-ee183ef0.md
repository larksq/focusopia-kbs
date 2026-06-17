---
source_original_title: "When Missing Becomes Structure: Intent-Preserving Policy Completion from Financial KOL Discourse"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "intent-preserving-policy-completion-ee183ef0"
source_nickname: "Intent-Preserving Policy Completion"
doc_type: short
full_text: sources/intent-preserving-policy-completion-ee183ef0.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# Intent-Preserving Policy Completion

## Overview
This paper argues that financial Key Opinion Leader (KOL) posts are not merely incomplete trading instructions, but **structured partial policies**. KOLs typically state **directional intent**—what to buy or sell and why—while leaving **execution decisions** unspecified, such as **when to enter, how much to allocate, and how long to hold**. The authors propose an intent-preserving completion framework that fills in those missing execution details without inventing unsupported directional signals.

## Core idea
The main contribution is the distinction between:
- **Intent**: the explicit buy/sell thesis and rationale expressed by the KOL
- **Execution**: the missing operational decisions needed to make the idea tradable

Instead of treating missing details as noise, the method treats them as a meaningful boundary between human thesis formation and machine policy completion. This is the basis of [[concepts/intent-preserving-policy-completion]].

## Method
The proposed framework uses **offline reinforcement learning** to complete the partial policy implied by KOL discourse. It is designed to:
- preserve the original directional thesis
- avoid unsupported entries
- avoid directional reversals
- convert social-media investment commentary into executable trading behavior

This places the work at the intersection of [[concepts/offline-reinforcement-learning]], [[concepts/kol-discourse]], and [[concepts/trading-policy-design]].

## Data and evaluation
The experiments use **multimodal KOL discourse** from **YouTube and X** over **2022–2025**. The evaluation focuses on whether the completed policy can improve trading outcomes while staying faithful to the original signal.

## Findings
The reported results indicate that the framework:
- achieves the **best return and Sharpe ratio** on both platforms
- maintains **zero unsupported entries**
- maintains **zero directional reversals**
- improves return by **18.9%** over the KOL-aligned baseline in ablation analysis

The key takeaway is that the model improves performance **without drifting away from the KOL's intended direction**.

## Why it matters
This work is relevant for systematic investing because it reframes unstructured commentary as a usable source of alpha signals, provided the model can separate **thesis extraction** from **execution synthesis**. It suggests a practical path for building tools that consume [[concepts/multimodal-market-signals]] and convert them into disciplined trading actions.

## Takeaway
The paper shows that missing execution details in KOL discourse can be modeled as a structured gap rather than a flaw, enabling safer and more faithful policy completion for trading applications.

## Related Concepts
- [[concepts/reinforcement-learning]]
- [[concepts/rl-in-finance]]
- [[concepts/transaction-cost-aware-trading]]
- [[concepts/llm-financial-news-analysis]]
- [[concepts/predictive-modeling-in-investing]]
- [[concepts/end-to-end-portfolio-construction]]
- [[concepts/alpha-evaluation-framework]]
- [[concepts/market-neutral-strategies]]
