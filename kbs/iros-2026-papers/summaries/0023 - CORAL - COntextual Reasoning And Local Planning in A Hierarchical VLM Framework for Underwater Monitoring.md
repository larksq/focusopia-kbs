---
doc_type: short
full_text: sources/0023 - CORAL - COntextual Reasoning And Local Planning in A Hierarchical VLM Framework for Underwater Monitoring.md
---

# 0023. CORAL: COntextual Reasoning And Local Planning in A Hierarchical VLM Framework for Underwater Monitoring

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** CORAL: COntextual Reasoning And Local Planning in A Hierarchical VLM Framework for Underwater Monitoring
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.14786v1
- PDF: https://arxiv.org/pdf/2603.14786v1

## Abstract-backed summary

Oyster reefs are critical ecosystem species that sustain biodiversity, filter water, and protect
coastlines, yet they continue to decline globally. Restoring these ecosystems requires regular
underwater monitoring to assess reef health, a task that remains costly, hazardous, and limited when
performed by human divers. Autonomous underwater vehicles (AUVs) offer a promising alternative, but
existing AUVs rely on geometry-based navigation that cannot interpret scene semantics. Recent
vision-language models (VLMs) enable semantic reasoning for intelligent exploration, but existing
VLM-driven systems adopt an end-to-end paradigm, introducing three key limitations. First, these
systems require the VLM to generate every navigation decision, forcing frequent waits for inference.
Second, VLMs cannot model robot dynamics, causing collisions in cluttered environments. Third,
limited self-correction allows small deviations to accumulate into large path errors. To address
these limitations, we propose CORAL, a framework that decouples high-level semantic reasoning from
low-level reactive control. The VLM provides high-level exploration guidance by selecting waypoints,
while a dynamics-based planner handles low-level collision-free execution. A geometric verification
module validates waypoints and triggers replanning when needed. Compared with the previous
state-of-the-art, CORAL improves coverage by 14.28% percentage points, or 17.85% relatively, reduces
collisions by 100%, and requires 57% fewer VLM calls.

## Key concepts

- [[concepts/applied-underwater|Applied Underwater]]
- [[concepts/applied-underwater-docking|Applied Underwater Docking]]
- [[concepts/autonomous-driving-while-end|Autonomous Driving While End]]
- [[concepts/high-level|High Level]]

## Source note

- [[sources/0023 - CORAL - COntextual Reasoning And Local Planning in A Hierarchical VLM Framework for Underwater Monitoring]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Zhenqi Wu, Yuanjie Lu, Xuesu Xiao, Xiaomin Lin

