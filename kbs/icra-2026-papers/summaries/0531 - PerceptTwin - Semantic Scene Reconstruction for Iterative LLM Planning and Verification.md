---
doc_type: short
full_text: sources/0531 - PerceptTwin - Semantic Scene Reconstruction for Iterative LLM Planning and Verification.md
---

# 0531. PerceptTwin: Semantic Scene Reconstruction for Iterative LLM Planning and Verification

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** PerceptTwin: Semantic Scene Reconstruction for Iterative LLM Planning and Verification
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2606.04226v1
- PDF: https://arxiv.org/pdf/2606.04226v1

## Abstract-backed summary

Simulation environments are useful for both robot policy learning and planning verification and
validation. Traditionally, the process of creating a simulation was onerous. Creating a bespoke
simulation environment for each individual environment that a robot would operate in was simply
infeasible. In this work, we introduce PerceptTwin, a fully automatic pipeline that constructs
interactive simulations directly from semantic scene representations produced by a robot's
perception stack. PerceptTwin combines open-vocabulary object maps with 3D asset generation,
affordance prediction, and commonsense condition checking. These interactive simulations can be used
to validate and refine plans before they are executed on the robot hardware. Borrowing from the AI
alignment literature, we also introduce an LLM judge that verifies plan correctness and alignment
with human preferences. Experiments show that PerceptTwin feedback allows LLM planners to refine
plans, enhance safety, and resist harmful black-box prompting attacks. In our suite of tasks,
PerceptTwin improves plan success by an average of approximately 39% for GPT5, GPT5Mini, and
GPT5Nano planners. Additionally, PerceptTwin also improves human plan verification by up to 18% on
average for plans that fail due to unfilled skill preconditions. Our results demonstrate the
potential of open-vocabulary scene simulation from robot perception as a foundation for safer, more
reliable robot planning.

## Key concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/open-vocabulary|Open Vocabulary]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/planning-that|Planning That]]

## Source note

- [[sources/0531 - PerceptTwin - Semantic Scene Reconstruction for Iterative LLM Planning and Verification]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Charlie Gauthier, Sacha Morin, Liam Paull

