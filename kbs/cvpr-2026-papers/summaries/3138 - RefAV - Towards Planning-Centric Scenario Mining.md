---
doc_type: short
full_text: sources/3138 - RefAV - Towards Planning-Centric Scenario Mining.md
---

# 3138. RefAV: Towards Planning-Centric Scenario Mining

**Source type:** CVPR 2026 accepted paper
**Paper title:** RefAV: Towards Planning-Centric Scenario Mining
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Davidson_RefAV_Towards_Planning-Centric_Scenario_Mining_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Davidson_RefAV_Towards_Planning-Centric_Scenario_Mining_CVPR_2026_paper.pdf

## Abstract-backed summary

Autonomous Vehicles (AVs) collect and pseudo-label terabytes of multi-modal data localized to HD
maps during normal fleet testing. However, identifying interesting and safety-critical scenarios
from uncurated driving logs remains a significant challenge. Traditional scenario mining techniques
are error-prone and prohibitively time-consuming, often relying on hand-crafted structured queries.
In this work, we revisit spatio-temporal scenario mining through the lens of recent vision-language
models (VLMs) to detect whether a described scenario occurs in a driving log and, if so, precisely
localize it in both time and space. To address this problem, we introduce RefAV, a large-scale
dataset of 10,000 diverse natural language queries that describe complex multi-agent interactions
relevant to motion planning derived from 1000 driving logs in the Argoverse 2 Sensor dataset. We
evaluate several referential multi-object trackers and present an empirical analysis of our
baselines. Notably, we find that naively repurposing off-the-shelf VLMs yields poor performance,
suggesting that scenario mining presents unique challenges. Lastly, we discuss our recently held
competition and share insights from the community. Our code and dataset are available on GitHub and
Argoverse.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3138 - RefAV - Towards Planning-Centric Scenario Mining]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Davidson, Cainan, Ramanan, Deva, Peri, Neehar

