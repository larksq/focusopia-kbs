---
doc_type: short
full_text: sources/structured-driving-retrieval.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2204
focusopia_cluster_tags:
  - focusopia/cluster/structured-driving-retrieval-2204
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/structured-driving-retrieval-2204
---

# Structured Driving Retrieval

## Overview
This paper presents **STRIVE-D**, a retrieval framework for autonomous driving videos that targets not only scene-level queries but also **dynamic driving events** such as cut-ins and hard braking. The core contribution is a **data-calibrated retrieval** approach that combines rule-based event reasoning with vision-language and keyword retrieval, making it more robust for complex queries in real driving data.

## Main idea
Standard video retrieval methods often fail on driving-specific event queries because the relevant motion may not be explicitly named in text and may not align well with lexical matching. Pure rule-based retrieval can express such events more directly, but it is fragile when the rule assumptions do not match the data distribution. STRIVE-D addresses this by estimating when a query rule is reliable using **weakly labeled in-domain videos**, adapting mismatched rules, and fusing calibrated rule scores with other retrieval signals.

## Key concepts
- **Driving video retrieval** for large-scale data curation and safety validation
- **Complex event queries** beyond simple scene descriptions
- **Rule-based retrieval** for structured event definitions
- **Data calibration** to measure rule reliability on in-domain data
- **Weak supervision** from weakly labeled videos
- **Score fusion** across rule, vision-language, and keyword-based retrieval

## What STRIVE-D does
STRIVE-D uses in-domain weak labels to:
1. estimate whether a rule is trustworthy for a given query,
2. adapt rules when they mismatch observed driving data,
3. combine calibrated rule outputs with semantic retrieval signals.

This makes retrieval more sensitive to motion-centric driving events while retaining the flexibility of learned multimodal methods.

## Findings
Across three driving benchmarks, including newly released human-annotated event data on **DrivingDojo**, STRIVE-D reports **up to 84% relative improvement in top-1 accuracy** over state-of-the-art methods.

## Why it matters
The paper is relevant to [[concepts/driving-video-retrieval]], [[concepts/structured-grounding]], and [[concepts/weak-supervision]] because it shows how structured event logic can be made practical through calibration rather than used as a brittle standalone heuristic. It also supports broader work on [[concepts/autonomous-driving-safety]] and [[concepts/video-retrieval]].

## Summary takeaway
STRIVE-D demonstrates that **structured event rules become much more useful when they are calibrated to real driving data and fused with semantic retrieval signals**.

## Related Concepts
- [[concepts/weak-supervision-for-video-understanding]]
- [[concepts/motion-grounding]]
- [[concepts/distribution-shift-robustness]]
- [[concepts/video-foundation-models]]
- [[concepts/vision-language-models]]
- [[concepts/counterfactual-driving-data]]
- [[concepts/traffic-intention-prediction]]
- [[concepts/temporal-risk-estimation]]
- [[concepts/weak-supervision-for-video-understanding]]
