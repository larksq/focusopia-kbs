---
doc_type: short
full_text: sources/0348 - SToRM - Supervised Token Reduction for Multi-Modal LLMs Toward Efficient End-To-End Autonomous Driving.md
---

# 0348. SToRM: Supervised Token Reduction for Multi-Modal LLMs Toward Efficient End-To-End Autonomous Driving

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SToRM: Supervised Token Reduction for Multi-Modal LLMs Toward Efficient End-To-End Autonomous Driving
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.11656v3
- PDF: https://arxiv.org/pdf/2602.11656v3

## Abstract-backed summary

In autonomous driving, end-to-end (E2E) driving systems that predict control commands directly from
sensor data have achieved significant advancements. For safe driving in unexpected scenarios, these
systems may additionally rely on human interventions such as natural language instructions. Using a
multi-modal large language model (MLLM) facilitates human-vehicle interaction and can improve
performance in such scenarios. However, this approach requires substantial computational resources
due to its reliance on an LLM and numerous visual tokens from sensor inputs, which are limited in
autonomous vehicles. Many MLLM studies have explored reducing visual tokens, but often suffer
end-task performance degradation compared to using all tokens. To enable efficient E2E driving while
maintaining performance comparable to using all tokens, this paper proposes the first Supervised
Token Reduction framework for multi-modal LLMs (SToRM). The proposed framework consists of three key
elements. First, a lightweight importance predictor with short-term sliding windows estimates token
importance scores. Second, a supervised training approach uses an auxiliary path to obtain
pseudo-supervision signals from an all-token LLM pass. Third, an anchor-context merging module
partitions tokens into anchors and context tokens, and merges context tokens into relevant anchors
to reduce redundancy while minimizing information loss. Experiments on the LangAuto benchmark show
that SToRM outperforms state-of-the-art E2E driving MLLMs under the same reduced-token budget,
maintaining all-token performance while reducing computational cost by up to 30x, and enabling
real-time E2E driving on a standard GPU.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/multi-modal|Multi Modal]]

## Source note

- [[sources/0348 - SToRM - Supervised Token Reduction for Multi-Modal LLMs Toward Efficient End-To-End Autonomous Driving]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Seo Hyun Kim, Jin Bok Park, Do Yeon Koo, Hogun Park, Il Yong Chun

