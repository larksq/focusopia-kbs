---
doc_type: short
full_text: sources/0117 - IDfRA - Self-Verification for Iterative Design in Robotic Assembly.md
---

# 0117. IDfRA: Self-Verification for Iterative Design in Robotic Assembly

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** IDfRA: Self-Verification for Iterative Design in Robotic Assembly
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.16998v1
- PDF: https://arxiv.org/pdf/2509.16998v1

## Abstract-backed summary

As robots proliferate in manufacturing, Design for Robotic Assembly (DfRA), which is designing
products for efficient automated assembly, is increasingly important. Traditional approaches to DfRA
rely on manual planning, which is time-consuming, expensive and potentially impractical for complex
objects. Large language models (LLM) have exhibited proficiency in semantic interpretation and
robotic task planning, stimulating interest in their application to the automation of DfRA. But
existing methodologies typically rely on heuristic strategies and rigid, hard-coded physics
simulators that may not translate into real-world assembly contexts. In this work, we present
Iterative Design for Robotic Assembly (IDfRA), a framework using iterative cycles of planning,
execution, verification, and re-planning, each informed by self-assessment, to progressively enhance
design quality within a fixed yet initially under-specified environment, thereby eliminating the
physics simulation with the real world itself. The framework accepts as input a target structure
together with a partial environmental representation. Through successive refinement, it converges
toward solutions that reconcile semantic fidelity with physical feasibility. Empirical evaluation
demonstrates that IDfRA attains 73.3\% top-1 accuracy in semantic recognisability, surpassing the
baseline on this metric. Moreover, the resulting assembly plans exhibit robust physical feasibility,
achieving an overall 86.9\% construction success rate, with design quality improving across
iterations, albeit not always monotonically. Pairwise human evaluation further corroborates the
advantages of IDfRA relative to alternative approaches. By integrating self-verification with
context-aware adaptation, the framework evidences strong potential for deployment in unstructured
manufacturing scenarios.

## Key concepts

- [[concepts/robotic-assembly|Robotic Assembly]]
- [[concepts/task-planning|Task Planning]]
- [[concepts/time-consuming|Time Consuming]]
- [[concepts/typically-rely|Typically Rely]]

## Source note

- [[sources/0117 - IDfRA - Self-Verification for Iterative Design in Robotic Assembly]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Nishka Khendry, Christos Margadji, Sebastian W. Pattinson

