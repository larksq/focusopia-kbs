---
source_original_title: "ToxiShield: Promoting Inclusive Developer Communication through Real-Time Toxicity Filtering"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "toxishield-filter-04c34276"
source_nickname: "ToxiShield Filter"
doc_type: short
full_text: sources/toxishield-filter-04c34276.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-1984
focusopia_cluster_tags:
  - focusopia/cluster/sensemaking-1984
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/sensemaking-1624
  - focusopia/cluster/sensemaking-1984
---

# ToxiShield Filter

## Overview
ToxiShield is a browser extension for GitHub pull requests designed to reduce toxic code-review communication in real time. It targets a practical [[real-time intervention]] problem: preventing harmful comments from escalating while preserving productive collaboration in software engineering teams.

## Core Idea
The system combines three coordinated modules:

1. **Toxicity Filter** — detects whether a comment is toxic.
2. **Communication Coach** — provides just-in-time, fine-grained toxicity categories with explanations.
3. **Reframer** — rewrites toxic text into a more constructive alternative.

This makes ToxiShield more than a detector: it is a [[behavior-change system]] that intervenes during the workflow, gives feedback, and suggests a better action.

## Model and Dataset Choices
The paper reports separate model selection for each module:

- **Toxicity Filter:** a BERT-based binary classifier trained on **38,761 code review samples**.
  - Reported performance: **98% accuracy** and **97% F1**.
- **Communication Coach:** prompt-tuned **Claude 3.5 Sonnet**.
  - Reported performance: **39% MCC** and **42% F1** on multiclass toxicity classification with reasoning.
- **Reframer:** fine-tuned **Llama 3.2** trained on **10,120 code review comments**.
  - Reported performance: **95.27% style transfer accuracy**, **97.03% fluency**, **67.07% content preservation**, and **84% J-score**.

## Evaluation
The system was also tested with a **human evaluation** based on the **Technology Acceptance Model (TAM)** with **10 participants**. The evaluation found that users perceived the tool as useful and easy to adopt.

## Why It Matters
ToxiShield shows how moderation and coaching can be embedded directly into developer tools rather than left to post-hoc analysis. Its design emphasizes:

- **Just-in-time intervention** inside the workflow
- **Human-readable explanations** rather than only binary flags
- **Constructive rewriting** instead of simple blocking
- **Measurable outcomes** across detection, coaching, and reframing

This makes it relevant to [[human-in-the-loop systems]], [[developer experience]], [[inclusive communication]], and [[concepts/workflow-integrated-coaching]].

## Takeaway
The paper proposes a practical, multi-stage communication assistant for code review that aims to improve inclusivity and collaboration by detecting toxicity, explaining it, and offering a constructive rewrite.

## Metadata
- **Authors:** MD Awsaf Alam Anindya, Showvik Biswas, Anindya Iqbal, Jaydeb Sarker, Amiangshu Bosu
- **Published:** 2026-04-15
- **Source:** arXiv
- **Topic:** Productizing coaching / behavior-change systems

## Related Concepts
- [[concepts/workflow-integrated-coaching]]
- [[concepts/behavior-change-systems]]
- [[concepts/conversational-coaching]]
- [[concepts/scaffolded-expert-guidance]]
- [[concepts/engagement-maintenance]]
- [[concepts/self-monitoring-dashboards]]
- [[concepts/cognitive-apprenticeship]]
